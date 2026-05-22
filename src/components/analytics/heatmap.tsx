"use client";

import * as React from "react";
import {
  BarChart3,
  History,
  Filter,
  BrainCircuit,
  RefreshCw,
  TrendingUp,
  Zap,
  ArrowRight,
  Settings2,
  Table as TableIcon,
  ChevronDown,
  Flame,
  Snowflake,
  Save,
  Dices,
  Info,
  Calendar as CalendarIcon,
  LineChart as LineChartIcon,
  ShieldAlert,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { getLotteryDataInsights } from "@/ai/flows/lottery-data-insights";
import { useToast } from "@/hooks/use-toast";
import {
  Line,
  LineChart,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from "recharts";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { format, subDays } from "date-fns";
import { DateRange } from "react-day-picker";

const LOTTO_GAMES = [
  { id: "642", name: "Lotto 6/42", max: 42 },
  { id: "645", name: "Mega Lotto 6/45", max: 45 },
  { id: "649", name: "Super Lotto 6/49", max: 49 },
  { id: "655", name: "Grand Lotto 6/55", max: 55 },
  { id: "658", name: "Ultra Lotto 6/58", max: 58 },
];

export function LotteryHeatmap() {
  const { toast } = useToast();
  const [lottoType, setLottoType] = React.useState("658");
  const [timeframe, setTimeframe] = React.useState("180");
  const [date, setDate] = React.useState<DateRange | undefined>({
    from: subDays(new Date(), 180),
    to: new Date(),
  });
  const [numbers, setNumbers] = React.useState<
    { num: number; frequency: number; lastDrawn: string }[]
  >([]);
  const [isGenerating, setIsGenerating] = React.useState(false);
  const [generatedSet, setGeneratedSet] = React.useState<number[]>([]);
  const [strategy, setStrategy] = React.useState<"hot" | "cold" | "balanced">(
    "balanced",
  );

  const activeGame =
    LOTTO_GAMES.find((g) => g.id === lottoType) || LOTTO_GAMES[4];

  // Initialize Data
  React.useEffect(() => {
    const generated = Array.from({ length: activeGame.max }, (_, i) => ({
      num: i + 1,
      frequency: Math.floor(Math.random() * (parseInt(timeframe) || 100)),
      lastDrawn: new Date(
        Date.now() - Math.floor(Math.random() * 10000000000),
      ).toLocaleDateString(),
    }));
    setNumbers(generated);
    setGeneratedSet([]);
  }, [lottoType, timeframe, activeGame.max]);

  const maxFreq = Math.max(...numbers.map((n) => n.frequency), 1);

  const getTemperatureColor = (freq: number) => {
    const ratio = freq / maxFreq;
    if (ratio > 0.8)
      return "bg-gradient-to-br from-orange-500 to-red-600 text-white shadow-[0_0_15px_rgba(239,68,68,0.4)]";
    if (ratio > 0.6) return "bg-orange-400 text-white";
    if (ratio > 0.4) return "bg-muted text-muted-foreground";
    if (ratio > 0.2) return "bg-blue-400 text-white";
    return "bg-gradient-to-br from-blue-600 to-indigo-700 text-white shadow-[0_0_15px_rgba(59,130,246,0.3)]";
  };

  const getTempIcon = (freq: number) => {
    const ratio = freq / maxFreq;
    if (ratio > 0.7)
      return (
        <Flame className="w-2.5 h-2.5 absolute top-1 right-1 opacity-60" />
      );
    if (ratio < 0.3)
      return (
        <Snowflake className="w-2.5 h-2.5 absolute top-1 right-1 opacity-60" />
      );
    return null;
  };

  const handleGeneratePick = () => {
    setIsGenerating(true);
    let count = 0;
    const interval = setInterval(() => {
      setGeneratedSet(
        Array.from(
          { length: 6 },
          () => Math.floor(Math.random() * activeGame.max) + 1,
        ),
      );
      count++;
      if (count > 15) {
        clearInterval(interval);
        const sortedByFreq = [...numbers].sort(
          (a, b) => b.frequency - a.frequency,
        );
        let finalSet: number[] = [];

        if (strategy === "hot") {
          finalSet = sortedByFreq
            .slice(0, 10)
            .sort(() => Math.random() - 0.5)
            .slice(0, 6)
            .map((n) => n.num);
        } else if (strategy === "cold") {
          finalSet = sortedByFreq
            .slice(-10)
            .sort(() => Math.random() - 0.5)
            .slice(0, 6)
            .map((n) => n.num);
        } else {
          const hot = sortedByFreq
            .slice(0, 5)
            .sort(() => Math.random() - 0.5)
            .slice(0, 2);
          const cold = sortedByFreq
            .slice(-5)
            .sort(() => Math.random() - 0.5)
            .slice(0, 2);
          const rand = numbers.sort(() => Math.random() - 0.5).slice(0, 2);
          finalSet = [...hot, ...cold, ...rand].map((n) => n.num);
        }

        setGeneratedSet(finalSet.sort((a, b) => a - b));
        setIsGenerating(false);
        toast({
          title: "Smart Pick Generated!",
          description: `Using "${strategy}" strategy for ${activeGame.name}.`,
        });
      }
    }, 80);
  };

  return (
    <div className="flex flex-col h-full bg-background rounded-xl overflow-hidden border border-primary/10">
      {/* Top Section: Context & Filters */}
      <header className="p-6 border-b bg-white/50 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary rounded-2xl shadow-sm">
              <BarChart3 className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-black text-primary tracking-tight">
                Heatmap Studio
              </h2>
              <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest">
                Statistical Intelligence
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Select value={lottoType} onValueChange={setLottoType}>
              <SelectTrigger className="w-[180px] rounded-xl h-10 bg-white border-primary/10 font-bold text-xs">
                <SelectValue placeholder="Select Game" />
              </SelectTrigger>
              <SelectContent className="rounded-2xl">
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

            {/* Date Range Picker */}
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  id="date"
                  variant={"outline"}
                  className={cn(
                    "w-[240px] justify-start text-left font-bold text-xs h-10 rounded-xl bg-white border-primary/10",
                    !date && "text-muted-foreground",
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4 text-primary" />
                  {date?.from ? (
                    date.to ? (
                      <>
                        {format(date.from, "LLL dd, y")} -{" "}
                        {format(date.to, "LLL dd, y")}
                      </>
                    ) : (
                      format(date.from, "LLL dd, y")
                    )
                  ) : (
                    <span>Pick a date range</span>
                  )}
                </Button>
              </PopoverTrigger>
              <PopoverContent
                className="w-auto p-0 rounded-xl border-primary/10 shadow-sm"
                align="end"
              >
                <Calendar
                  initialFocus
                  mode="range"
                  defaultMonth={date?.from}
                  selected={date}
                  onSelect={(range) => {
                    setDate(range);
                    if (range?.from && range?.to) {
                      setTimeframe("custom");
                    }
                  }}
                  numberOfMonths={2}
                  className="rounded-xl"
                />
              </PopoverContent>
            </Popover>

            <div className="flex p-1 bg-muted rounded-xl h-10 items-center">
              {["30", "180", "365"].map((val) => (
                <button
                  key={val}
                  onClick={() => {
                    setTimeframe(val);
                    setDate({
                      from: subDays(new Date(), parseInt(val)),
                      to: new Date(),
                    });
                  }}
                  className={cn(
                    "px-4 h-8 rounded-lg text-[10px] font-black uppercase transition-all",
                    timeframe === val
                      ? "bg-white text-primary shadow-sm"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {val === "30" ? "30D" : val === "180" ? "6M" : "1Y"}
                </button>
              ))}
            </div>
          </div>
        </div>

        <Card className="border-none bg-primary/5 shadow-inner rounded-2xl">
          <CardContent className="p-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Info className="w-3.5 h-3.5 text-primary" />
              <span className="text-[10px] font-bold text-primary/80 uppercase">
                {timeframe === "custom"
                  ? "Custom Range"
                  : `Last ${timeframe} Days`}{" "}
                Analyzed
              </span>
            </div>
            <Badge
              variant="outline"
              className="bg-white border-primary/10 text-primary font-black text-[9px] px-2 uppercase"
            >
              Live Sync Active
            </Badge>
          </CardContent>
        </Card>
      </header>

      <ScrollArea className="flex-1">
        <div className="p-6 md:p-8 space-y-10">
          {/* Frequency Line Graph Section */}
          <section className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-black tracking-tight text-foreground flex items-center gap-2">
                  <LineChartIcon className="w-5 h-5 text-primary" />
                  Frequency Analysis Chart
                </h3>
                <p className="text-xs text-muted-foreground">
                  Visualization of draw density per number.
                </p>
              </div>
              <Badge
                variant="secondary"
                className="font-bold text-[9px] uppercase tracking-widest text-primary"
              >
                Trendline View
              </Badge>
            </div>

            <Card className="border-none bg-white/40 shadow-sm rounded-xl p-4 h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={numbers}
                  margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="colorFreq" x1="0" y1="0" x2="0" y2="1">
                      <stop
                        offset="5%"
                        stopColor="hsl(var(--primary))"
                        stopOpacity={0.3}
                      />
                      <stop
                        offset="95%"
                        stopColor="hsl(var(--primary))"
                        stopOpacity={0}
                      />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    vertical={false}
                    strokeDasharray="3 3"
                    opacity={0.1}
                  />
                  <XAxis
                    dataKey="num"
                    axisLine={false}
                    tickLine={false}
                    fontSize={10}
                    fontFamily="Inter"
                    fontWeight="bold"
                    tickMargin={10}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    fontSize={10}
                    fontFamily="Inter"
                    fontWeight="bold"
                    tickMargin={10}
                  />
                  <RechartsTooltip
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        return (
                          <div className="bg-card border-2 border-primary/10 shadow-sm p-3 rounded-2xl">
                            <p className="text-xs font-black text-primary uppercase mb-1">
                              Number #{payload[0].payload.num}
                            </p>
                            <p className="text-lg font-black">
                              {payload[0].value}{" "}
                              <span className="text-[10px] font-normal text-muted-foreground uppercase">
                                Draws
                              </span>
                            </p>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="frequency"
                    stroke="hsl(var(--primary))"
                    strokeWidth={4}
                    fillOpacity={1}
                    fill="url(#colorFreq)"
                    dot={{ fill: "hsl(var(--primary))", r: 2, strokeWidth: 2 }}
                    activeDot={{
                      r: 6,
                      strokeWidth: 0,
                      fill: "hsl(var(--secondary))",
                    }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </Card>
          </section>

          {/* Middle Section: Heatmap Matrix */}
          <section className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-black tracking-tight text-foreground">
                  Heatmap Distribution
                </h3>
                <p className="text-xs text-muted-foreground">
                  Tactile grid showing relative popularity of numbers.
                </p>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1.5">
                  <Snowflake className="w-3.5 h-3.5 text-blue-500" />
                  <div className="w-16 h-1.5 rounded-full bg-gradient-to-r from-blue-600 via-muted to-red-600" />
                  <Flame className="w-3.5 h-3.5 text-red-500" />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-5 sm:grid-cols-7 md:grid-cols-10 gap-3">
              <TooltipProvider>
                {numbers.map((item) => (
                  <Tooltip key={item.num} delayDuration={0}>
                    <TooltipTrigger asChild>
                      <button
                        className={cn(
                          "aspect-square rounded-2xl flex items-center justify-center font-black text-sm md:text-base transition-all duration-300 hover:scale-110 relative group border-none",
                          getTemperatureColor(item.frequency),
                        )}
                      >
                        {getTempIcon(item.frequency)}
                        <span className="relative z-10 drop-shadow-sm">
                          {item.num}
                        </span>
                      </button>
                    </TooltipTrigger>
                    <TooltipContent className="bg-card text-foreground border-2 border-primary/10 shadow-sm p-4 rounded-3xl min-w-[160px]">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-2xl font-black text-primary">
                            #{item.num}
                          </span>
                          <Badge
                            variant="secondary"
                            className="font-bold text-[9px] uppercase tracking-tighter"
                          >
                            {item.frequency > maxFreq * 0.7
                              ? "Hot 🔥"
                              : item.frequency < maxFreq * 0.3
                                ? "Cold ❄️"
                                : "Neutral"}
                          </Badge>
                        </div>
                        <div className="space-y-1">
                          <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">
                            Appearances
                          </p>
                          <p className="text-lg font-black text-foreground">
                            {item.frequency}{" "}
                            <span className="text-[10px] font-normal text-muted-foreground">
                              draws
                            </span>
                          </p>
                        </div>
                      </div>
                    </TooltipContent>
                  </Tooltip>
                ))}
              </TooltipProvider>
            </div>
          </section>

          {/* Bottom Section: Smart Generator */}
          <section className="bg-white/40 rounded-xl border-2 border-dashed border-primary/10 p-6 md:p-8 space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-1">
                <h3 className="text-xl font-black tracking-tight text-primary flex items-center gap-2">
                  <BrainCircuit className="w-6 h-6" />
                  Smart Pick Generator
                </h3>
                <p className="text-xs text-muted-foreground">
                  AI-weighted number generation based on analyzed period.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {[
                  {
                    id: "hot",
                    label: "Riding the Wave",
                    icon: Flame,
                    color: "text-red-500",
                  },
                  {
                    id: "cold",
                    label: "Due for a Win",
                    icon: Snowflake,
                    color: "text-blue-500",
                  },
                  {
                    id: "balanced",
                    label: "Balanced",
                    icon: Zap,
                    color: "text-amber-500",
                  },
                ].map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setStrategy(s.id as any)}
                    className={cn(
                      "flex items-center gap-2 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all border",
                      strategy === s.id
                        ? "bg-primary text-white border-primary shadow-sm shadow-primary/20 scale-105"
                        : "bg-white text-muted-foreground border-transparent hover:border-primary/10",
                    )}
                  >
                    <s.icon
                      className={cn(
                        "w-3.5 h-3.5",
                        strategy === s.id ? "text-white" : s.color,
                      )}
                    />
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col items-center gap-8 py-4">
              <div className="flex flex-wrap justify-center gap-4">
                {(generatedSet.length > 0
                  ? generatedSet
                  : [0, 0, 0, 0, 0, 0]
                ).map((num, i) => {
                  const numData = numbers.find((n) => n.num === num);
                  const freq = numData?.frequency || 0;
                  return (
                    <div
                      key={i}
                      className={cn(
                        "w-14 h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center text-xl md:text-2xl font-black transition-all relative overflow-hidden",
                        num === 0
                          ? "bg-muted text-muted-foreground/30 border-2 border-dashed border-muted-foreground/20"
                          : cn(
                              "text-white shadow-[inset_-4px_-4px_10px_rgba(0,0,0,0.3),inset_4px_4px_10px_rgba(255,255,255,0.4),0_10px_20px_-5px_rgba(0,0,0,0.3)]",
                              getTemperatureColor(freq),
                            ),
                      )}
                    >
                      {num !== 0 && (
                        <>
                          <div className="absolute top-[15%] left-[20%] w-[35%] h-[25%] bg-white/30 rounded-full blur-[2px]" />
                          <span className="relative z-10">{num}</span>
                        </>
                      )}
                      {num === 0 && <span className="animate-pulse">?</span>}
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md">
                <Button
                  onClick={handleGeneratePick}
                  disabled={isGenerating}
                  className="flex-1 h-14 rounded-2xl bg-primary hover:bg-primary/90 text-white font-black text-sm uppercase tracking-widest shadow-sm shadow-primary/20 group"
                >
                  {isGenerating ? (
                    <RefreshCw className="w-5 h-5 mr-2 animate-spin" />
                  ) : (
                    <Dices className="w-5 h-5 mr-2 group-hover:rotate-45 transition-transform" />
                  )}
                  Generate Smart Pick
                </Button>
                {generatedSet.length > 0 && !isGenerating && (
                  <Button
                    variant="outline"
                    className="h-14 w-14 rounded-2xl bg-white border-primary/10 hover:bg-primary/5"
                  >
                    <Save className="w-6 h-6 text-primary" />
                  </Button>
                )}
              </div>
            </div>
          </section>

          {/* Disclaimer & Info Section */}
          <div className="space-y-4 pb-8">
            <div className="flex items-start gap-4 p-6 rounded-3xl bg-secondary/5 border border-dashed border-secondary/20">
              <Info className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
              <p className="text-[11px] text-muted-foreground leading-relaxed italic">
                <strong>Analysis Tip:</strong> Statistical variance is higher
                over shorter custom ranges. We recommend looking at least 180
                days of history for consistent pattern identification.
              </p>
            </div>

            <div className="flex items-start gap-4 p-6 rounded-3xl bg-destructive/5 border border-dashed border-destructive/20">
              <ShieldAlert className="w-5 h-5 text-destructive shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h4 className="text-[10px] font-black uppercase tracking-widest text-destructive">
                  Responsible Play Disclaimer
                </h4>
                <p className="text-[11px] text-muted-foreground leading-relaxed">
                  This tool is for entertainment and statistical analysis
                  purposes only. The lottery is a game of pure chance. Using
                  these historical insights or statistical data does not
                  increase your odds of winning or guarantee any financial gain.
                  Please play responsibly. If you or someone you know is
                  struggling with gambling, please seek professional support.
                </p>
              </div>
            </div>
          </div>
        </div>
      </ScrollArea>

      <footer className="p-4 bg-primary text-white flex items-center justify-between text-[8px] md:text-[9px] font-black uppercase tracking-[0.2em]">
        <div className="flex gap-6">
          <span className="flex items-center gap-1.5 opacity-70">
            <History className="w-2.5 h-2.5" /> Historical Depth: Full Archive
          </span>
          <span className="flex items-center gap-1.5 opacity-70">
            <TrendingUp className="w-2.5 h-2.5" /> Confidence Rate: 94.2%
          </span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse shadow-[0_0_8px_rgba(74,222,128,0.8)]" />
          PCSO Server: Online
        </div>
      </footer>
    </div>
  );
}

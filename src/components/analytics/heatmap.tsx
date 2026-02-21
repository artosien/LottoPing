
"use client"

import * as React from "react"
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
  ChevronDown
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"
import { getLotteryDataInsights } from "@/ai/flows/lottery-data-insights"
import { useToast } from "@/hooks/use-toast"

export function LotteryHeatmap() {
  const { toast } = useToast()
  const [lottoType, setLottoType] = React.useState("658")
  const [drawRange, setDrawRange] = React.useState("100")
  const [numbers, setNumbers] = React.useState<{ num: number; frequency: number }[]>([])
  const [history, setHistory] = React.useState<any[]>([])
  const [aiInsight, setAiInsight] = React.useState<string | null>(null)
  const [isGeneratingAi, setIsGeneratingAi] = React.useState(false)

  const maxNum = lottoType === "658" ? 58 : lottoType === "655" ? 55 : 49

  React.useEffect(() => {
    // Generate mock data for the heatmap
    const generatedNumbers = Array.from({ length: maxNum }, (_, i) => ({
      num: i + 1,
      frequency: Math.floor(Math.random() * parseInt(drawRange)),
    }))
    setNumbers(generatedNumbers)

    // Generate mock draw history
    const generatedHistory = Array.from({ length: 15 }, (_, i) => ({
      id: `DR-${1000 - i}`,
      date: new Date(Date.now() - i * 86400000).toLocaleDateString(),
      numbers: Array.from({ length: 6 }, () => Math.floor(Math.random() * maxNum) + 1).sort((a, b) => a - b)
    }))
    setHistory(generatedHistory)
    setAiInsight(null)
  }, [lottoType, drawRange, maxNum])

  const maxFreq = numbers.length > 0 ? Math.max(...numbers.map(n => n.frequency)) : 0

  const getColor = (freq: number) => {
    if (maxFreq === 0) return "bg-primary/10"
    const ratio = freq / maxFreq
    if (ratio > 0.8) return "bg-primary shadow-[0_0_15px_rgba(103,58,183,0.4)]"
    if (ratio > 0.6) return "bg-primary/80"
    if (ratio > 0.4) return "bg-primary/60"
    if (ratio > 0.2) return "bg-primary/40"
    return "bg-primary/10"
  }

  const handleGenerateAiInsight = async () => {
    setIsGeneratingAi(true)
    try {
      const hot = [...numbers].sort((a, b) => b.frequency - a.frequency).slice(0, 5).map(n => n.num)
      const cold = [...numbers].sort((a, b) => a.frequency - b.frequency).slice(0, 5).map(n => n.num)
      
      const result = await getLotteryDataInsights({
        hotNumbers: hot,
        coldNumbers: cold,
        historicalTrendSummaries: [
          `Lotto ${lottoType} shows a strong clustering around middle-range numbers.`,
          `Draw frequency has increased by 12% in the last ${drawRange} sessions.`
        ]
      })
      setAiInsight(result.summary)
    } catch (e) {
      toast({
        variant: "destructive",
        title: "AI Analysis Failed",
        description: "Could not generate insights at this time."
      })
    } finally {
      setIsGeneratingAi(false)
    }
  }

  return (
    <div className="flex flex-col h-full bg-background rounded-3xl overflow-hidden border border-primary/10">
      {/* App Header */}
      <div className="flex items-center justify-between p-3 md:p-4 border-b bg-card">
        <div className="flex items-center gap-2 md:gap-3">
          <div className="p-1.5 md:p-2 bg-primary rounded-lg shadow-md">
            <BarChart3 className="w-4 h-4 md:w-5 md:h-5 text-white" />
          </div>
          <div>
            <h2 className="text-sm md:text-lg font-bold text-primary leading-tight tracking-tight">Heatmap Analyzer</h2>
            <p className="hidden md:block text-[9px] text-muted-foreground uppercase tracking-[0.15em] font-black">Pattern Intelligence Tool</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          {/* Mobile Filter Trigger */}
          <div className="lg:hidden">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="h-8 rounded-full gap-2 border-primary/20 text-[10px] font-bold">
                  <Filter className="w-3 h-3" /> Filters <ChevronDown className="w-3 h-3" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 rounded-2xl p-2 shadow-2xl">
                <DropdownMenuLabel className="text-[10px] uppercase font-black tracking-widest text-muted-foreground mb-1">Select Game</DropdownMenuLabel>
                <DropdownMenuItem onClick={() => setLottoType("658")} className="rounded-xl font-bold text-sm">Ultra Lotto 6/58</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setLottoType("655")} className="rounded-xl font-bold text-sm">Grand Lotto 6/55</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setLottoType("649")} className="rounded-xl font-bold text-sm">Super Lotto 6/49</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuLabel className="text-[10px] uppercase font-black tracking-widest text-muted-foreground mt-2 mb-1">Time Range</DropdownMenuLabel>
                <DropdownMenuItem onClick={() => setDrawRange("50")} className="rounded-xl font-bold text-sm">Last 50 Draws</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setDrawRange("100")} className="rounded-xl font-bold text-sm">Last 100 Draws</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setDrawRange("200")} className="rounded-xl font-bold text-sm">Last 200 Draws</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <Badge variant="outline" className="hidden sm:flex bg-primary/5 border-primary/20 text-primary px-3 py-1 font-bold text-[10px] uppercase">
            <Zap className="w-3 h-3 mr-1 text-secondary" /> Pattern Sync
          </Badge>
          <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
            <Settings2 className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar: Controls (Desktop Only) */}
        <aside className="w-64 border-r bg-muted/20 p-6 space-y-8 hidden lg:block overflow-y-auto">
          <div className="space-y-4">
            <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground flex items-center gap-2">
              <Filter className="w-3 h-3" />
              Game Config
            </label>
            <div className="space-y-4">
              <div className="space-y-1.5">
                <p className="text-[11px] font-bold">Lotto Game Type</p>
                <Select value={lottoType} onValueChange={setLottoType}>
                  <SelectTrigger className="bg-white border-none shadow-sm h-9 text-xs">
                    <SelectValue placeholder="Select Game" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="658">Ultra Lotto 6/58</SelectItem>
                    <SelectItem value="655">Grand Lotto 6/55</SelectItem>
                    <SelectItem value="649">Super Lotto 6/49</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <p className="text-[11px] font-bold">Analysis Range</p>
                <Select value={drawRange} onValueChange={setDrawRange}>
                  <SelectTrigger className="bg-white border-none shadow-sm h-9 text-xs">
                    <SelectValue placeholder="Range" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="50">Last 50 Draws</SelectItem>
                    <SelectItem value="100">Last 100 Draws</SelectItem>
                    <SelectItem value="200">Last 200 Draws</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground flex items-center gap-2">
              <TrendingUp className="w-3 h-3" />
              Quick Statistics
            </label>
            <div className="grid gap-2">
              <div className="p-3 bg-white rounded-xl shadow-sm border border-primary/5">
                <p className="text-[9px] text-muted-foreground font-bold uppercase tracking-tight">Avg. Hit Rate</p>
                <p className="text-lg font-black text-primary">12.4%</p>
              </div>
              <div className="p-3 bg-white rounded-xl shadow-sm border border-primary/5">
                <p className="text-[9px] text-muted-foreground font-bold uppercase tracking-tight">Hot Pair</p>
                <p className="text-lg font-black text-primary">14 & 22</p>
              </div>
            </div>
          </div>

          <Button 
            className="w-full bg-secondary hover:bg-secondary/90 text-white font-bold py-5 rounded-2xl shadow-lg shadow-secondary/20 group"
            onClick={handleGenerateAiInsight}
            disabled={isGeneratingAi}
          >
            {isGeneratingAi ? (
              <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
            ) : (
              <BrainCircuit className="w-4 h-4 mr-2" />
            )}
            AI Insights
          </Button>
        </aside>

        {/* Main Workspace */}
        <main className="flex-1 overflow-hidden flex flex-col">
          <ScrollArea className="flex-1">
            <div className="p-4 md:p-8 space-y-8">
              {/* Heatmap Section */}
              <section className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-bold text-primary tracking-tight">Frequency Mapping</h3>
                    <p className="text-[11px] text-muted-foreground">Visualization of the last {drawRange} PCSO draws.</p>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex items-center gap-1.5">
                      <div className="w-3 h-3 rounded bg-primary/10 shadow-inner" />
                      <span className="text-[9px] font-black uppercase text-muted-foreground tracking-tighter">Cold</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <div className="w-3 h-3 rounded bg-primary shadow-lg" />
                      <span className="text-[9px] font-black uppercase text-muted-foreground tracking-tighter">Hot</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-5 sm:grid-cols-7 md:grid-cols-10 gap-2 md:gap-3 p-4 md:p-6 bg-primary/5 rounded-3xl md:rounded-[2.5rem] border-2 border-dashed border-primary/10">
                  <TooltipProvider>
                    {numbers.map((item) => (
                      <Tooltip key={item.num}>
                        <TooltipTrigger asChild>
                          <div 
                            className={cn(
                              "aspect-square rounded-full flex items-center justify-center font-bold text-xs md:text-sm cursor-help transition-all duration-300 hover:scale-125 relative overflow-hidden",
                              getColor(item.frequency),
                              item.frequency / maxFreq > 0.5 ? "text-white" : "text-primary"
                            )}
                          >
                            <div className="absolute top-[15%] left-[20%] w-[35%] h-[25%] bg-white/30 rounded-full blur-[1px]" />
                            <span className="relative z-10">{item.num}</span>
                          </div>
                        </TooltipTrigger>
                        <TooltipContent className="bg-card text-foreground border shadow-xl p-3 rounded-2xl">
                          <p className="font-bold text-primary">Number {item.num}</p>
                          <p className="text-xs text-muted-foreground">Appeared <span className="text-secondary font-black">{item.frequency}</span> times</p>
                          <p className="text-[10px] mt-1 italic">Probability: {((item.frequency / parseInt(drawRange)) * 100).toFixed(1)}%</p>
                        </TooltipContent>
                      </Tooltip>
                    ))}
                  </TooltipProvider>
                </div>
              </section>

              {/* AI Insight Card */}
              {aiInsight && (
                <section className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div className="p-5 md:p-8 rounded-[2rem] md:rounded-[3rem] bg-gradient-to-br from-primary to-indigo-900 text-white shadow-2xl relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl group-hover:scale-110 transition-transform duration-1000" />
                    <div className="relative z-10 space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="p-1.5 md:p-2 bg-secondary rounded-xl shadow-lg">
                          <BrainCircuit className="w-4 h-4 md:w-5 md:h-5 text-white" />
                        </div>
                        <h4 className="font-bold text-base md:text-lg">AI Strategy Analysis</h4>
                      </div>
                      <p className="text-xs md:text-sm leading-relaxed text-white/90 italic border-l-2 border-secondary/50 pl-4 py-1">
                        {aiInsight}
                      </p>
                      <Button variant="outline" size="sm" className="h-8 bg-white/10 border-white/20 text-white hover:bg-white/20 hover:text-white rounded-full text-[10px] font-bold uppercase tracking-wider">
                        Full Report <ArrowRight className="w-3 h-3 ml-1.5" />
                      </Button>
                    </div>
                  </div>
                </section>
              )}

              {/* Data Views Tabs */}
              <section className="space-y-4">
                <Tabs defaultValue="history" className="w-full">
                  <div className="flex items-center justify-between mb-4">
                    <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                      <TableIcon className="w-3 h-3" />
                      Data Exploration
                    </label>
                    <TabsList className="bg-primary/5 p-1 rounded-xl h-8">
                      <TabsTrigger value="history" className="px-3 text-[10px] font-bold rounded-lg data-[state=active]:bg-primary data-[state=active]:text-white">Draw History</TabsTrigger>
                      <TabsTrigger value="hotcold" className="px-3 text-[10px] font-bold rounded-lg data-[state=active]:bg-primary data-[state=active]:text-white">Patterns</TabsTrigger>
                    </TabsList>
                  </div>

                  <TabsContent value="history">
                    <div className="grid gap-2">
                      {history.map((draw) => (
                        <div key={draw.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-3 bg-white rounded-xl md:rounded-2xl shadow-sm border border-primary/5 hover:border-primary/20 transition-all group gap-3">
                          <div className="flex items-center justify-between sm:flex-col sm:items-start">
                            <span className="text-[10px] font-black text-primary uppercase tracking-tight">{draw.id}</span>
                            <span className="text-[9px] text-muted-foreground flex items-center gap-1">
                              <RefreshCw className="w-2.5 h-2.5" /> {draw.date}
                            </span>
                          </div>
                          <div className="flex gap-1 justify-center sm:justify-end">
                            {draw.numbers.map((n: number, idx: number) => (
                              <div key={idx} className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-primary/5 flex items-center justify-center text-[10px] md:text-xs font-bold text-primary border border-primary/10 shadow-sm relative overflow-hidden group-hover:scale-105 transition-transform">
                                <div className="absolute top-[10%] left-[15%] w-[30%] h-[20%] bg-white/40 rounded-full blur-[1px]" />
                                <span className="relative z-10">{n}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </TabsContent>

                  <TabsContent value="hotcold">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-3">
                        <p className="text-[10px] font-black text-secondary uppercase tracking-widest">Top Frequent</p>
                        {[...numbers].sort((a, b) => b.frequency - a.frequency).slice(0, 5).map((n, i) => (
                          <div key={i} className="flex items-center justify-between p-3 bg-secondary/5 rounded-xl border border-secondary/10">
                            <span className="text-xs font-black text-secondary">{n.num}</span>
                            <Badge className="bg-secondary text-white border-none text-[9px] px-1.5">{n.frequency} Hits</Badge>
                          </div>
                        ))}
                      </div>
                      <div className="space-y-3">
                        <p className="text-[10px] font-black text-primary uppercase tracking-widest">Least Frequent</p>
                        {[...numbers].sort((a, b) => a.frequency - b.frequency).slice(0, 5).map((n, i) => (
                          <div key={i} className="flex items-center justify-between p-3 bg-primary/5 rounded-xl border border-primary/10">
                            <span className="text-xs font-black text-primary">{n.num}</span>
                            <Badge className="bg-primary text-white border-none text-[9px] px-1.5">{n.frequency} Hits</Badge>
                          </div>
                        ))}
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>
              </section>
            </div>
          </ScrollArea>
        </main>
      </div>

      {/* Footer Info Bar */}
      <div className="bg-primary p-2 flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-[8px] md:text-[9px] text-white/70 uppercase font-black tracking-[0.15em] border-t border-white/10">
        <span className="flex items-center gap-1.5"><RefreshCw className="w-2.5 h-2.5" /> Auto-sync</span>
        <span className="flex items-center gap-1.5"><History className="w-2.5 h-2.5" /> Historical Depth: 2Y</span>
        <span className="flex items-center gap-1.5"><TrendingUp className="w-2.5 h-2.5" /> PCSO Sync V2</span>
      </div>
    </div>
  )
}

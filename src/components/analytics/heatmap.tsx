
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
  Search,
  Settings2,
  Table as TableIcon
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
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
    <div className="flex flex-col h-[85vh] md:h-[80vh] bg-background">
      {/* App Header */}
      <div className="flex items-center justify-between p-4 border-b bg-card">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary rounded-lg">
            <BarChart3 className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-primary">Heatmap Analyzer Studio</h2>
            <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">Advanced PCSO Analysis Tool</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="bg-primary/5 border-primary/20 text-primary px-3 py-1 font-bold">
            <Zap className="w-3 h-3 mr-1 text-secondary animate-pulse" /> Live Analysis
          </Badge>
          <Button variant="ghost" size="icon" className="rounded-full">
            <Settings2 className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar: Controls */}
        <aside className="w-64 border-r bg-muted/20 p-6 space-y-8 hidden lg:block">
          <div className="space-y-4">
            <label className="text-xs font-black uppercase tracking-widest text-muted-foreground flex items-center gap-2">
              <Filter className="w-3 h-3" />
              Draw Configuration
            </label>
            <div className="space-y-4">
              <div className="space-y-1.5">
                <p className="text-xs font-bold">Lotto Game Type</p>
                <Select value={lottoType} onValueChange={setLottoType}>
                  <SelectTrigger className="bg-white border-none shadow-sm">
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
                <p className="text-xs font-bold">Analysis Range</p>
                <Select value={drawRange} onValueChange={setDrawRange}>
                  <SelectTrigger className="bg-white border-none shadow-sm">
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
            <label className="text-xs font-black uppercase tracking-widest text-muted-foreground flex items-center gap-2">
              <TrendingUp className="w-3 h-3" />
              Quick Stats
            </label>
            <div className="grid gap-2">
              <div className="p-3 bg-white rounded-xl shadow-sm border border-primary/5">
                <p className="text-[10px] text-muted-foreground font-bold uppercase">Avg. Hit Rate</p>
                <p className="text-lg font-black text-primary">12.4%</p>
              </div>
              <div className="p-3 bg-white rounded-xl shadow-sm border border-primary/5">
                <p className="text-[10px] text-muted-foreground font-bold uppercase">Most Frequent Pair</p>
                <p className="text-lg font-black text-primary">14 & 22</p>
              </div>
            </div>
          </div>

          <Button 
            className="w-full bg-secondary hover:bg-secondary/90 text-white font-bold py-6 rounded-2xl shadow-lg shadow-secondary/20 group"
            onClick={handleGenerateAiInsight}
            disabled={isGeneratingAi}
          >
            {isGeneratingAi ? (
              <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
            ) : (
              <BrainCircuit className="w-4 h-4 mr-2 group-hover:rotate-12 transition-transform" />
            )}
            AI Insights
          </Button>
        </aside>

        {/* Main Workspace */}
        <main className="flex-1 overflow-hidden flex flex-col">
          <ScrollArea className="flex-1">
            <div className="p-8 space-y-8">
              {/* Heatmap Section */}
              <section className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-primary tracking-tight">Frequency Distribution</h3>
                    <p className="text-xs text-muted-foreground">Visual mapping of number occurrences in {drawRange} draws.</p>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded bg-primary/10 shadow-inner" />
                      <span className="text-[10px] font-bold uppercase text-muted-foreground">Rare</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded bg-primary shadow-lg" />
                      <span className="text-[10px] font-bold uppercase text-muted-foreground">Frequent</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-5 sm:grid-cols-7 md:grid-cols-10 gap-3 p-6 bg-primary/5 rounded-[2.5rem] border-2 border-dashed border-primary/10">
                  <TooltipProvider>
                    {numbers.map((item) => (
                      <Tooltip key={item.num}>
                        <TooltipTrigger asChild>
                          <div 
                            className={cn(
                              "aspect-square rounded-full flex items-center justify-center font-bold text-sm cursor-help transition-all duration-300 hover:scale-125 relative overflow-hidden",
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
                  <div className="p-6 rounded-[2.5rem] bg-gradient-to-br from-primary to-indigo-900 text-white shadow-2xl relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl group-hover:scale-110 transition-transform duration-1000" />
                    <div className="relative z-10 space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-secondary rounded-xl shadow-lg">
                          <BrainCircuit className="w-5 h-5 text-white" />
                        </div>
                        <h4 className="font-bold text-lg">Predictive Strategy Summary</h4>
                      </div>
                      <p className="text-sm leading-relaxed text-white/90 italic border-l-2 border-secondary/50 pl-4 py-1">
                        {aiInsight}
                      </p>
                      <Button variant="outline" size="sm" className="bg-white/10 border-white/20 text-white hover:bg-white/20 hover:text-white rounded-full">
                        View Full Report <ArrowRight className="w-3 h-3 ml-2" />
                      </Button>
                    </div>
                  </div>
                </section>
              )}

              {/* Data Views Tabs */}
              <section className="space-y-4">
                <Tabs defaultValue="history" className="w-full">
                  <div className="flex items-center justify-between mb-4">
                    <label className="text-xs font-black uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                      <TableIcon className="w-3 h-3" />
                      Data Exploration
                    </label>
                    <TabsList className="bg-primary/5 p-1 rounded-xl h-9">
                      <TabsTrigger value="history" className="text-xs font-bold rounded-lg data-[state=active]:bg-primary data-[state=active]:text-white">Draw History</TabsTrigger>
                      <TabsTrigger value="hotcold" className="text-xs font-bold rounded-lg data-[state=active]:bg-primary data-[state=active]:text-white">Hot/Cold Log</TabsTrigger>
                    </TabsList>
                  </div>

                  <TabsContent value="history">
                    <div className="grid gap-3">
                      {history.map((draw) => (
                        <div key={draw.id} className="flex items-center justify-between p-4 bg-white rounded-2xl shadow-sm border border-primary/5 hover:border-primary/20 transition-all group">
                          <div className="flex flex-col">
                            <span className="text-xs font-black text-primary uppercase tracking-tight">{draw.id}</span>
                            <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                              <RefreshCw className="w-2.5 h-2.5" /> {draw.date}
                            </span>
                          </div>
                          <div className="flex gap-1.5">
                            {draw.numbers.map((n: number, idx: number) => (
                              <div key={idx} className="w-8 h-8 rounded-full bg-primary/5 flex items-center justify-center text-xs font-bold text-primary border border-primary/10 shadow-sm relative overflow-hidden group-hover:scale-110 transition-transform">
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
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-3">
                        <p className="text-xs font-black text-secondary uppercase tracking-widest">Top Hot Numbers</p>
                        {[...numbers].sort((a, b) => b.frequency - a.frequency).slice(0, 5).map((n, i) => (
                          <div key={i} className="flex items-center justify-between p-3 bg-secondary/5 rounded-xl border border-secondary/10">
                            <span className="text-sm font-black text-secondary">{n.num}</span>
                            <Badge className="bg-secondary text-white border-none text-[9px]">{n.frequency} Hits</Badge>
                          </div>
                        ))}
                      </div>
                      <div className="space-y-3">
                        <p className="text-xs font-black text-primary uppercase tracking-widest">Top Cold Numbers</p>
                        {[...numbers].sort((a, b) => a.frequency - b.frequency).slice(0, 5).map((n, i) => (
                          <div key={i} className="flex items-center justify-between p-3 bg-primary/5 rounded-xl border border-primary/10">
                            <span className="text-sm font-black text-primary">{n.num}</span>
                            <Badge className="bg-primary text-white border-none text-[9px]">{n.frequency} Hits</Badge>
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
      <div className="bg-primary p-2 flex items-center justify-center gap-8 text-[9px] text-white/70 uppercase font-black tracking-[0.2em]">
        <span className="flex items-center gap-2"><RefreshCw className="w-3 h-3" /> Auto-syncing Data</span>
        <span className="flex items-center gap-2"><History className="w-3 h-3" /> Historical Depth: 2 Years</span>
        <span className="flex items-center gap-2"><TrendingUp className="w-3 h-3" /> Algorithm: PCSO Pattern Sync</span>
      </div>
    </div>
  )
}

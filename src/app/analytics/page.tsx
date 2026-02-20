
"use client"

import { AppShell } from "@/components/layout/app-shell"
import { LotteryHeatmap } from "@/components/analytics/heatmap"
import { TrendsChart } from "@/components/analytics/trends-chart"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BrainCircuit, Sparkles, TrendingUp, AlertCircle } from "lucide-react"
import { getLotteryDataInsights } from "@/ai/flows/lottery-data-insights"
import * as React from "react"
import { Skeleton } from "@/components/ui/skeleton"

export default function AnalyticsPage() {
  const [aiInsight, setAiInsight] = React.useState<string | null>(null)
  const [isLoading, setIsLoading] = React.useState(true)

  React.useEffect(() => {
    const fetchInsights = async () => {
      try {
        const result = await getLotteryDataInsights({
          hotNumbers: [12, 24, 33, 41, 58],
          coldNumbers: [1, 9, 15, 27, 44],
          historicalTrendSummaries: [
            "Powerball jackpots are peaking on average every 4 months.",
            "Numbers between 10-30 show the highest frequency in the last 12 draws.",
            "Friday draws have shown a 15% higher number repetition rate."
          ]
        })
        setAiInsight(result.summary)
      } catch (e) {
        console.error(e)
      } finally {
        setIsLoading(false)
      }
    }
    fetchInsights()
  }, [])

  return (
    <AppShell>
      <div className="space-y-8 pb-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-primary">Advanced Analytics</h1>
            <p className="text-muted-foreground">
              Deep dive into historical data and probability heatmaps.
            </p>
          </div>
          <div className="flex gap-2">
            <Badge variant="secondary" className="px-4 py-1 text-sm font-bold">
              Updated 2m ago
            </Badge>
          </div>
        </div>

        {/* AI Insight Card */}
        <Card className="border-none shadow-xl bg-gradient-to-br from-indigo-900 to-primary text-white overflow-hidden relative">
          <CardHeader className="relative z-10 pb-2">
            <div className="flex items-center gap-2 text-secondary">
              <BrainCircuit className="w-5 h-5" />
              <span className="text-xs font-bold uppercase tracking-wider">Lottoping AI Analyst</span>
            </div>
            <CardTitle className="text-2xl mt-2 flex items-center gap-2">
              Strategic Draw Insights <Sparkles className="w-5 h-5 text-secondary" />
            </CardTitle>
          </CardHeader>
          <CardContent className="relative z-10">
            {isLoading ? (
              <div className="space-y-2">
                <Skeleton className="h-4 w-full bg-white/10" />
                <Skeleton className="h-4 w-4/5 bg-white/10" />
                <Skeleton className="h-4 w-3/4 bg-white/10" />
              </div>
            ) : (
              <div className="prose prose-invert max-w-none">
                <p className="text-white/90 leading-relaxed text-lg">
                  {aiInsight}
                </p>
              </div>
            )}
          </CardContent>
          <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl pointer-events-none" />
        </Card>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <TrendsChart />
          </div>
          <div className="space-y-6">
            <Card className="border-none shadow-md">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Hot Numbers</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-3">
                  {[12, 24, 33, 41, 58].map(n => (
                    <div 
                      key={n} 
                      className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-white relative overflow-hidden bg-primary shadow-[inset_-2px_-2px_5px_rgba(0,0,0,0.3),inset_2px_2px_5px_rgba(255,255,255,0.4),0_6px_10px_-2px_rgba(0,0,0,0.2)]"
                    >
                      <div className="absolute top-[15%] left-[20%] w-[30%] h-[20%] bg-white/30 rounded-full blur-[0.5px]" />
                      <span className="relative z-10">{n}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            <Card className="border-none shadow-md">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Cold Numbers</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-3">
                  {[1, 9, 15, 27, 44].map(n => (
                    <div 
                      key={n} 
                      className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-muted-foreground relative overflow-hidden bg-muted shadow-[inset_-2px_-2px_5px_rgba(0,0,0,0.1),inset_2px_2px_5px_rgba(255,255,255,0.8),0_4px_6px_-1px_rgba(0,0,0,0.1)]"
                    >
                      <div className="absolute top-[15%] left-[20%] w-[30%] h-[20%] bg-white/50 rounded-full blur-[0.5px]" />
                      <span className="relative z-10">{n}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            <Card className="border-none shadow-md bg-amber-50 border border-amber-100">
              <CardContent className="pt-6 flex gap-3">
                <AlertCircle className="w-5 h-5 text-amber-600 shrink-0" />
                <p className="text-xs text-amber-800 leading-relaxed">
                  <strong>Pro Tip:</strong> Statistics show that a mix of even and odd numbers occurs in 68% of winning draws.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        <LotteryHeatmap />
      </div>
    </AppShell>
  )
}

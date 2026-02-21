
"use client"

import * as React from "react"
import { RefreshCw, Zap, TrendingUp } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const INITIAL_RESULTS = [
  { id: 1, name: "Ultra Lotto 6/58", nextDraw: "Tue, Fri, Sun • 9:00 PM", jackpot: "₱120.5M", numbers: [8, 15, 22, 39, 45, 52], bonus: null },
  { id: 2, name: "Grand Lotto 6/55", nextDraw: "Mon, Wed, Sat • 9:00 PM", jackpot: "₱49.8M", numbers: [3, 11, 28, 33, 41, 54], bonus: null },
  { id: 3, name: "Super Lotto 6/49", nextDraw: "Tue, Thu, Sun • 9:00 PM", jackpot: "₱15.2M", numbers: [5, 12, 21, 30, 38, 44], bonus: null },
]

export function LiveResults() {
  const [results, setResults] = React.useState(INITIAL_RESULTS)
  const [isUpdating, setIsUpdating] = React.useState(false)
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
    const interval = setInterval(() => {
      setIsUpdating(true)
      setTimeout(() => {
        setResults(prev => prev.map(res => {
          let maxNum = 49;
          if (res.name.includes("58")) maxNum = 58;
          else if (res.name.includes("55")) maxNum = 55;

          return {
            ...res,
            numbers: Array.from({ length: 6 }, () => Math.floor(Math.random() * maxNum) + 1).sort((a,b) => a-b)
          }
        }))
        setIsUpdating(false)
      }, 1000)
    }, 15000)
    return () => clearInterval(interval)
  }, [])

  if (!mounted) {
    return (
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {INITIAL_RESULTS.map((res) => (
          <div key={res.id} className="h-[220px] rounded-2xl bg-muted animate-pulse" />
        ))}
      </div>
    )
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {results.map((lottery) => (
        <Card key={lottery.id} className="overflow-hidden border-none shadow-sm hover:shadow-xl transition-all group bg-card rounded-2xl">
          <CardHeader className="flex flex-row items-center justify-between pb-3 space-y-0 bg-primary/5 p-4">
            <div className="space-y-0.5">
              <CardTitle className="text-base font-bold text-primary">{lottery.name}</CardTitle>
              <p className="text-[10px] text-muted-foreground flex items-center gap-1">
                <Zap className="w-2.5 h-2.5 text-secondary" />
                {lottery.nextDraw}
              </p>
            </div>
            <Badge variant="secondary" className="font-bold text-xs py-0.5 px-2">
              {lottery.jackpot}
            </Badge>
          </CardHeader>
          <CardContent className="p-4 pt-6">
            <div className="flex flex-wrap gap-2 justify-center mb-6">
              {lottery.numbers.map((num, i) => (
                <div 
                  key={i} 
                  className={cn(
                    "w-10 h-10 md:w-11 md:h-11 rounded-full flex items-center justify-center font-bold text-base md:text-lg transition-all relative overflow-hidden border-none",
                    "bg-white text-primary shadow-[inset_-2px_-2px_5px_rgba(0,0,0,0.15),inset_2px_2px_5px_rgba(255,255,255,1),0_8px_15px_-4px_rgba(0,0,0,0.2)]",
                    isUpdating ? "animate-bounce" : "group-hover:scale-110"
                  )}
                >
                  <div className="absolute top-[15%] left-[20%] w-[35%] h-[25%] bg-white/60 rounded-full blur-[1px]" />
                  <span className="relative z-10">{num}</span>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-dashed border-primary/10">
              <div className="flex items-center gap-2 text-[10px] text-muted-foreground font-medium">
                <RefreshCw className={cn("w-2.5 h-2.5", isUpdating && "animate-spin")} />
                Live
              </div>
              <Button variant="ghost" size="sm" className="h-7 text-[10px] text-primary font-bold hover:bg-primary/5 uppercase tracking-wider">
                Trends <TrendingUp className="ml-1.5 w-3 h-3" />
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

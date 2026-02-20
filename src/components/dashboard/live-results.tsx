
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

  // Simulate real-time updates
  React.useEffect(() => {
    const interval = setInterval(() => {
      setIsUpdating(true)
      setTimeout(() => {
        setResults(prev => prev.map(res => {
          // Determine max number based on game type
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

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {results.map((lottery) => (
        <Card key={lottery.id} className="overflow-hidden border-none shadow-md hover:shadow-xl transition-all group">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0 bg-primary/5">
            <div>
              <CardTitle className="text-lg font-bold text-primary">{lottery.name}</CardTitle>
              <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                <Zap className="w-3 h-3 text-secondary" />
                Next Draw: {lottery.nextDraw}
              </p>
            </div>
            <Badge variant="secondary" className="font-bold text-sm py-1 px-3">
              {lottery.jackpot}
            </Badge>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="flex flex-wrap gap-2 justify-center mb-4">
              {lottery.numbers.map((num, i) => (
                <div 
                  key={i} 
                  className={cn(
                    "w-11 h-11 rounded-full flex items-center justify-center font-bold text-lg transition-all relative overflow-hidden border-none",
                    "bg-white text-primary shadow-[inset_-3px_-3px_7px_rgba(0,0,0,0.2),inset_3px_3px_7px_rgba(255,255,255,1),0_10px_20px_-5px_rgba(0,0,0,0.2)]",
                    isUpdating ? "animate-bounce" : "group-hover:scale-110"
                  )}
                >
                  <div className="absolute top-[15%] left-[20%] w-[35%] h-[25%] bg-white/60 rounded-full blur-[1px]" />
                  <span className="relative z-10">{num}</span>
                </div>
              ))}
              {lottery.bonus && (
                <div 
                  className={cn(
                    "w-11 h-11 rounded-full flex items-center justify-center font-bold text-lg text-white transition-all relative overflow-hidden border-none",
                    "bg-secondary shadow-[inset_-3px_-3px_7px_rgba(0,0,0,0.3),inset_3px_3px_7px_rgba(255,255,255,0.4),0_10px_20px_-5px_rgba(0,0,0,0.3)]",
                    "group-hover:scale-110"
                  )}
                >
                  <div className="absolute top-[15%] left-[20%] w-[35%] h-[25%] bg-white/30 rounded-full blur-[1px]" />
                  <span className="relative z-10">{lottery.bonus}</span>
                </div>
              )}
            </div>
            <div className="flex items-center justify-between mt-6 pt-4 border-t border-dashed">
              <div className="flex items-center gap-2 text-xs text-muted-foreground font-medium">
                <RefreshCw className={cn("w-3 h-3", isUpdating && "animate-spin")} />
                Live update
              </div>
              <Button variant="ghost" size="sm" className="text-xs text-primary font-bold hover:bg-primary/10">
                View Trends <TrendingUp className="ml-2 w-3 h-3" />
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
